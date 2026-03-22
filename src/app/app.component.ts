import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ApiResponse {
  session_id: string;
  query: string;
  intent: 'sql' | 'general' | string;
  headline: string;
  answer: string;
  key_insights: string[];
  sql_query: string;
  chart_path: string | null;
  chart_url: string | null;
  follow_up_questions: string[];
  elapsed_seconds: number;
  error: string | null;
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  text: string;
  response?: ApiResponse;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  @ViewChild('messagesContainer')
  messagesContainer?: ElementRef<HTMLDivElement>;

  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'http://localhost:8000';

  prompt = '';
  isLoading = false;
  errorMessage = '';

  messages: ChatMessage[] = [
    {
      role: 'system',
      text: 'Ask analytics questions. I will call your agentic pipeline and return summary, insights, SQL, chart, and follow-ups.',
    },
  ];

  sendPrompt(question?: string): void {
    const userInput = (question ?? this.prompt).trim();
    if (!userInput || this.isLoading) {
      return;
    }

    this.errorMessage = '';
    this.messages.push({ role: 'user', text: userInput });
    this.prompt = '';
    this.isLoading = true;
    this.scrollToBottom();

    this.http
      .post<ApiResponse>(`${this.apiBaseUrl}/api/query`, { query: userInput })
      .subscribe({
        next: (response) => {
          const assistantText = response.error
            ? `Request failed: ${response.error}`
            : response.headline || response.answer || 'Response received.';

          this.messages.push({
            role: 'assistant',
            text: assistantText,
            response,
          });

          this.isLoading = false;
          this.scrollToBottom();
        },
        error: (error) => {
          this.errorMessage =
            error?.error?.detail || error?.message || 'API request failed.';
          this.messages.push({
            role: 'assistant',
            text: 'I could not reach the API. Check if the backend is running on http://localhost:8000.',
          });
          this.isLoading = false;
          this.scrollToBottom();
        },
      });
  }

  resolveChartUrl(chartUrl: string | null | undefined): string | null {
    if (!chartUrl) {
      return null;
    }
    if (chartUrl.startsWith('http://') || chartUrl.startsWith('https://')) {
      return chartUrl;
    }
    return `${this.apiBaseUrl}${chartUrl}`;
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.messagesContainer?.nativeElement;
      if (!el) {
        return;
      }
      el.scrollTop = el.scrollHeight;
    }, 30);
  }
}
