import { Component, inject, OnInit, signal } from '@angular/core';
import { ChatbotService } from './chatbot.service';
import { ToastService } from '../shared/Services/toast.service';

@Component({
  imports: [],
  selector: 'app-chatbot',
  styleUrl: './chatbot.scss',
  templateUrl: './chatbot.html',
})
export class Chatbot {
  private _chatbotService = inject(ChatbotService);
  private _toastService = inject(ToastService);

  protected question = signal<string>('');
  protected answer = signal<string>('');
  public loading = signal<boolean>(false);

  UserQuestionHandler(question:string){
    var mainQuestion = question.trim();
    
    if(!mainQuestion){
      this._toastService.error('Invalid Question','please send corrected question.');
      return;
    }
    
    this.question.set(mainQuestion);
    this.loading.set(true);
    
    this._chatbotService.Ask(this.question()).subscribe({
    next: (answer:string | any) => {
      this.loading.set(false);
      this.answer.set(answer);
      this.question.set('');
    },
    error: (err) => {
      this._toastService.error('Invalid Response','Oops, something went wrong, please try again later.');
      this.loading.set(false);
      console.log(err);
    },
    })

  }

}
