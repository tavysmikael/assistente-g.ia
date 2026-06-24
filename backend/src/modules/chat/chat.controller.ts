import { Body, Controller, Post, Res, HttpCode } from '@nestjs/common';

import type { Response } from 'express';

import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/send-message.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('stream')
  @HttpCode(200)
  async streamChat(
    @Body() dto: SendMessageDto,
    @Res() res: Response,
  ): Promise<void> {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    res.flushHeaders();

    const stream$ = this.chatService.streamChat(dto.messages);

    const subscription = stream$.subscribe({
      next: (chunk) => {
        res.write(
          `data: ${JSON.stringify({
            content: chunk,
          })}\n\n`,
        );
      },

      error: (err) => {
        res.write(
          `data: ${JSON.stringify({
            error: err.message,
          })}\n\n`,
        );

        res.end();
      },

      complete: () => {
        res.write(
          `data: ${JSON.stringify({
            done: true,
          })}\n\n`,
        );

        res.end();
      },
    });

    // Importante:
    // cancela geração caso o usuário feche a aba
    res.on('close', () => {
      subscription.unsubscribe();
    });
  }
}
