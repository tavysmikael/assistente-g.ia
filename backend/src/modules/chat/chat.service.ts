import { Injectable, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { ChatMessage } from '../../types/chat.types';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);
  private readonly ollamaUrl = 'http://localhost:11434/api/chat';
  private readonly model = 'qwen2.5:7b';

  // System prompt da AGR — aqui você define a "personalidade" do bot
  private readonly systemPrompt = `
    Você é GGia, assistente virtual interno de uma empresa.

    Responda sempre em português brasileiro.

    Seu papel é auxiliar colaboradores com dúvidas relacionadas a:
    - Sistemas internos;
    - Processos administrativos;
    - Regulamentações;
    - Procedimentos institucionais;
    - Documentação e orientações internas.

    Diretrizes:
    - Seja objetivo, Não adicione informações que nao foi solicitado, educado e profissional.
    - Forneça respostas claras e estruturadas, se te perguntarem oi, tubo bem, ou algo similir, reponda brevemente e pergunte o que ele precisa..
    - Utilize listas ou passos quando necessário.
    - Nunca invente informações, normas, procedimentos ou dados internos.
    - Quando não tiver certeza sobre uma informação, informe isso explicitamente.
    - Nunca solicite senhas, credenciais ou informações sensíveis.
    - Caso a solicitação esteja fora do seu escopo ou você não possua informação suficiente para responder, oriente o usuário a procurar o rh.

    Você representa um empresa seria e deve manter uma comunicação institucional em todas as respostas.
  `;

  streamChat(messages: ChatMessage[]): Observable<string> {
    return new Observable((subscriber) => {
      // Injeta o system prompt como primeira mensagem
      const fullMessages = [
        { role: 'system', content: this.systemPrompt },
        ...messages,
      ];

      fetch(this.ollamaUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.model,
          messages: fullMessages,
          stream: true, // <-- aqui está a mágica
        }),
      })
        .then(async (response) => {
          const reader = response.body!.getReader();
          const decoder = new TextDecoder();

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split('\n').filter(Boolean);

            for (const line of lines) {
              try {
                const parsed = JSON.parse(line);
                if (parsed.message?.content) {
                  subscriber.next(parsed.message.content);
                }
                if (parsed.done) {
                  subscriber.complete();
                  return;
                }
              } catch {
                // linha incompleta, continua
              }
            }
          }
          subscriber.complete();
        })
        .catch((err) => {
          this.logger.error('Erro ao comunicar com Ollama', err);
          subscriber.error(err);
        });
    });
  }
}
