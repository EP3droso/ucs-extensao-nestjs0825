// auth.module.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';

@Module({
  providers: [AuthService],
  exports: [AuthService], // 🔑 exportar para outros módulos conseguirem usar
})
export class AuthModule {}