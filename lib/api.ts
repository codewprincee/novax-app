const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor() {
    // Load tokens from localStorage on client side
    if (typeof window !== 'undefined') {
      this.accessToken = localStorage.getItem('accessToken');
      this.refreshToken = localStorage.getItem('refreshToken');
    }
  }

  setTokens(accessToken: string, refreshToken: string) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
    }
  }

  clearTokens() {
    this.accessToken = null;
    this.refreshToken = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  }

  private async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) return false;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: this.refreshToken }),
      });

      if (response.ok) {
        const data = await response.json();
        this.setTokens(data.data.accessToken, data.data.refreshToken);
        return true;
      }
    } catch (error) {
      console.error('Failed to refresh token:', error);
    }

    this.clearTokens();
    return false;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };

    if (this.accessToken) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.accessToken}`;
    }

    try {
      let response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      // If unauthorized, try to refresh token
      if (response.status === 401 && this.refreshToken) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          (headers as Record<string, string>)['Authorization'] = `Bearer ${this.accessToken}`;
          response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
          });
        }
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Network error',
      };
    }
  }

  // Auth endpoints
  async register(email: string, password: string, name?: string) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  }

  async login(email: string, password: string) {
    const response = await this.request<{
      user: any;
      accessToken: string;
      refreshToken: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data) {
      this.setTokens(response.data.accessToken, response.data.refreshToken);
    }

    return response;
  }

  async logout() {
    const response = await this.request('/auth/logout', { method: 'POST' });
    this.clearTokens();
    return response;
  }

  async getMe() {
    return this.request('/auth/me');
  }

  async updateProfile(data: { name?: string; avatar?: string; timezone?: string }) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Google OAuth - redirect to backend
  getGoogleAuthUrl() {
    return `${API_BASE_URL}/auth/google`;
  }

  // Posts endpoints
  async getPosts(params?: { status?: string; platform?: string; page?: number; limit?: number }) {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set('status', params.status);
    if (params?.platform) searchParams.set('platform', params.platform);
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());

    const query = searchParams.toString();
    return this.request(`/posts${query ? `?${query}` : ''}`);
  }

  async getPost(id: string) {
    return this.request(`/posts/${id}`);
  }

  async createPost(data: {
    content: string;
    platforms: string[];
    mediaUrls?: string[];
    scheduledFor?: string;
    threadPosts?: { content: string; mediaUrls?: string[] }[];
  }) {
    return this.request('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updatePost(id: string, data: Partial<{
    content: string;
    platforms: string[];
    mediaUrls: string[];
    scheduledFor: string;
  }>) {
    return this.request(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deletePost(id: string) {
    return this.request(`/posts/${id}`, { method: 'DELETE' });
  }

  async publishNow(id: string) {
    return this.request(`/posts/${id}/publish-now`, { method: 'POST' });
  }

  async getQueue() {
    return this.request('/posts/queue');
  }

  // Social Accounts
  async getAccounts() {
    return this.request('/accounts');
  }

  async connectTwitter() {
    // Get OAuth URL with authentication
    const response = await this.request<{ url: string }>('/accounts/connect/twitter/init');
    if (response.success && response.data) {
      window.location.href = (response.data as { url: string }).url;
    } else {
      throw new Error(response.error || 'Failed to initiate Twitter connection');
    }
  }

  async connectLinkedIn() {
    // Get OAuth URL with authentication
    const response = await this.request<{ url: string }>('/accounts/connect/linkedin/init');
    if (response.success && response.data) {
      window.location.href = (response.data as { url: string }).url;
    } else {
      throw new Error(response.error || 'Failed to initiate LinkedIn connection');
    }
  }

  async disconnectAccount(id: string) {
    return this.request(`/accounts/${id}`, { method: 'DELETE' });
  }

  // Templates
  async getTemplates(params?: { category?: string; search?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.set('category', params.category);
    if (params?.search) searchParams.set('search', params.search);

    const query = searchParams.toString();
    return this.request(`/templates${query ? `?${query}` : ''}`);
  }

  async createTemplate(data: { name: string; content: string; category?: string }) {
    return this.request('/templates', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async useTemplate(id: string, variables?: Record<string, string>) {
    return this.request(`/templates/${id}/use`, {
      method: 'POST',
      body: JSON.stringify({ variables }),
    });
  }

  // Analytics
  async getAnalyticsOverview(params?: { startDate?: string; endDate?: string; platform?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.startDate) searchParams.set('startDate', params.startDate);
    if (params?.endDate) searchParams.set('endDate', params.endDate);
    if (params?.platform) searchParams.set('platform', params.platform);

    const query = searchParams.toString();
    return this.request(`/analytics/overview${query ? `?${query}` : ''}`);
  }

  async getBestTimes(platform?: string) {
    return this.request(`/analytics/best-times${platform ? `?platform=${platform}` : ''}`);
  }

  // AI - Using backend service with Gemini
  async generatePost(data: {
    topic: string;
    platform: 'twitter' | 'linkedin';
    tone?: string;
    length?: string;
    includeHashtags?: boolean;
  }) {
    return this.request('/ai/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generateThread(data: { topic: string; threadLength?: number; tone?: string }) {
    return this.request('/ai/generate-thread', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async improveContent(data: { content: string; platform: string; improvementType?: string }) {
    return this.request('/ai/improve', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generateHashtags(data: { content: string; platform: string; count?: number }) {
    return this.request('/ai/hashtags', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async repurposeContent(data: { content: string; sourcePlatform: string; targetPlatform: string }) {
    return this.request('/ai/repurpose', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAiUsage() {
    return this.request('/ai/usage');
  }

  // Payments
  async getPlans() {
    return this.request('/payments/plans');
  }

  async createPaymentOrder(planName: string, billingCycle: 'monthly' | 'yearly') {
    return this.request('/payments/orders', {
      method: 'POST',
      body: JSON.stringify({ planName, billingCycle }),
    });
  }

  async verifyPayment(data: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) {
    return this.request('/payments/verify', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getSubscription() {
    return this.request('/payments/subscription');
  }

  async cancelSubscription(cancelImmediately?: boolean) {
    return this.request('/payments/subscription/cancel', {
      method: 'POST',
      body: JSON.stringify({ cancelImmediately }),
    });
  }

  // Queue endpoints
  async getQueueSettings() {
    return this.request('/queue/settings');
  }

  async updateQueueSettings(data: {
    isEnabled?: boolean;
    postsPerDay?: number;
    preferredTimes?: string[];
    timezone?: string;
  }) {
    return this.request('/queue/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async getQueuedPosts() {
    return this.request('/posts?status=scheduled');
  }

  async updatePostOrder(postIds: string[]) {
    return this.request('/queue/reorder', {
      method: 'PUT',
      body: JSON.stringify({ postIds }),
    });
  }

  async retryFailedPost(postId: string) {
    return this.request(`/posts/${postId}/retry`, { method: 'POST' });
  }

  async reschedulePost(postId: string, scheduledFor: string) {
    return this.request(`/posts/${postId}`, {
      method: 'PUT',
      body: JSON.stringify({ scheduledFor }),
    });
  }

  // Quota endpoints
  async getUserQuota() {
    return this.request('/quota');
  }

  // Analytics endpoints
  async getTwitterAnalytics() {
    return this.request('/analytics/twitter');
  }

  async getPostAnalytics(params?: { startDate?: string; endDate?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.startDate) searchParams.set('startDate', params.startDate);
    if (params?.endDate) searchParams.set('endDate', params.endDate);
    const query = searchParams.toString();
    return this.request(`/analytics/posts${query ? `?${query}` : ''}`);
  }

  async getPostingActivity() {
    return this.request('/analytics/activity');
  }

  async getCurrentStreak() {
    return this.request('/analytics/streak');
  }

  async getCachedAnalytics() {
    return this.request('/analytics/cached');
  }

  async triggerAnalyticsSync() {
    return this.request('/analytics/sync', { method: 'POST' });
  }

  // Templates CRUD
  async updateTemplate(id: string, data: { name?: string; content?: string; category?: string }) {
    return this.request(`/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTemplate(id: string) {
    return this.request(`/templates/${id}`, { method: 'DELETE' });
  }

  // AI Settings
  async getAiSettings() {
    return this.request('/ai/settings');
  }

  async updateAiSettings(data: {
    defaultTone?: string;
    defaultLength?: string;
    includeHashtags?: boolean;
    includeEmojis?: boolean;
    customPrompt?: string;
  }) {
    return this.request('/ai/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async saveVoiceSample(content: string) {
    return this.request('/ai/voice-sample', {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
  }

  async analyzeVoice() {
    return this.request('/ai/analyze-voice', { method: 'POST' });
  }

  async getVoiceAnalysis() {
    return this.request('/ai/voice-analysis');
  }

  // Invite codes
  async verifyInviteCode(code: string) {
    return this.request('/auth/verify-invite', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
  }

  // Early access
  async submitEarlyAccess(data: { name: string; email: string; phone?: string }) {
    return this.request('/early-access', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Social accounts
  getTwitterAuthUrl() {
    return `${API_BASE_URL}/accounts/connect/twitter`;
  }

  getLinkedInAuthUrl() {
    return `${API_BASE_URL}/accounts/connect/linkedin`;
  }

  // AutoPost endpoints
  async getAutopostSettings() {
    return this.request('/autopost/settings');
  }

  async updateAutopostSettings(data: {
    enabled?: boolean;
    topics?: string[];
    contentPillars?: string[];
    tone?: string;
    postsPerDay?: number;
    postingTimes?: string[];
    timezone?: string;
    preferredDays?: string[];
    includeHashtags?: boolean;
    includeEmojis?: boolean;
  }) {
    return this.request('/autopost/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async generateAutopostBatch(count?: number) {
    return this.request('/autopost/generate', {
      method: 'POST',
      body: JSON.stringify({ count: count || 10 }),
    });
  }

  async getAutopostQueue() {
    return this.request('/autopost/queue');
  }

  async scheduleAutopostQueue() {
    return this.request('/autopost/queue/schedule', { method: 'POST' });
  }

  async removeFromAutopostQueue(itemId: string) {
    return this.request(`/autopost/queue/${itemId}`, { method: 'DELETE' });
  }

  async editAutopostQueueItem(itemId: string, data: { content?: string; scheduledFor?: string }) {
    return this.request(`/autopost/queue/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async clearAutopostQueue() {
    return this.request('/autopost/queue', { method: 'DELETE' });
  }

  async regenerateAutopostItem(itemId: string) {
    return this.request(`/autopost/regenerate/${itemId}`, { method: 'POST' });
  }

  async getAutopostStats() {
    return this.request('/autopost/stats');
  }

  // ============================================
  // LinkedIn Sync endpoints
  // ============================================

  async triggerLinkedInSync() {
    return this.request('/linkedin/sync', { method: 'POST' });
  }

  async getLinkedInSyncStatus() {
    return this.request('/linkedin/sync/status');
  }

  async getSyncedPosts(params?: { page?: number; limit?: number; platform?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.platform) searchParams.set('platform', params.platform);
    const query = searchParams.toString();
    return this.request(`/linkedin/posts${query ? `?${query}` : ''}`);
  }

  async togglePostTraining(postId: string, isUsedForTraining: boolean) {
    return this.request(`/linkedin/posts/${postId}`, {
      method: 'PUT',
      body: JSON.stringify({ isUsedForTraining }),
    });
  }

  async updateLinkedInSyncSettings(data: { autoSync?: boolean; syncFrequency?: string }) {
    return this.request('/linkedin/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // ============================================
  // Voice Profile endpoints (enhanced)
  // ============================================

  async analyzeVoiceFromSyncedPosts() {
    return this.request('/ai/voice/analyze', { method: 'POST' });
  }

  async getVoiceProfile() {
    return this.request('/ai/voice/profile');
  }

  async updateVoiceInstructions(instructions: string) {
    return this.request('/ai/voice/instructions', {
      method: 'PUT',
      body: JSON.stringify({ instructions }),
    });
  }

  // ============================================
  // Voice-aware Generation endpoints
  // ============================================

  async generateWithVoice(data: {
    topic: string;
    platform: 'twitter' | 'linkedin';
    tone?: string;
    length?: string;
    includeHashtags?: boolean;
  }) {
    return this.request('/ai/generate/with-voice', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generateHooks(data: { topic: string; count?: number; platform?: string }) {
    return this.request('/ai/generate/hooks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generateCTAs(data: { topic: string; count?: number; goal?: string }) {
    return this.request('/ai/generate/ctas', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generateCarouselScript(data: {
    topic: string;
    slides?: number;
    style?: string;
  }) {
    return this.request('/ai/generate/carousel', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async predictEngagement(data: { content: string; platform: string }) {
    return this.request('/ai/predict-engagement', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Generic content generation for AI assist drawer
  async generateContent(data: {
    action: string;
    prompt: string;
    context?: string;
    platform?: string;
  }) {
    return this.request('/ai/assist', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // ============================================
  // UTM Tracking endpoints
  // ============================================

  async generateUTMUrl(data: {
    url: string;
    source?: string;
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
    platform?: 'twitter' | 'linkedin';
    postId?: string;
  }) {
    return this.request('/utm/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async autoTagLinks(data: {
    content: string;
    platform: 'twitter' | 'linkedin';
    campaign?: string;
    postId?: string;
  }) {
    return this.request('/utm/auto-tag', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUTMAnalytics(params?: {
    startDate?: string;
    endDate?: string;
    postId?: string;
    limit?: number;
  }) {
    const searchParams = new URLSearchParams();
    if (params?.startDate) searchParams.set('startDate', params.startDate);
    if (params?.endDate) searchParams.set('endDate', params.endDate);
    if (params?.postId) searchParams.set('postId', params.postId);
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    const query = searchParams.toString();
    return this.request(`/utm/analytics${query ? `?${query}` : ''}`);
  }
}

// Export singleton instance
export const api = new ApiClient();
export default api;
