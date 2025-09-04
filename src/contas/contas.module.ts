import { Module } from '@nestjs/common';
import { ContasController } from './contas.controller';
import { ContasService } from './contas.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Accounts, AccountsSchema } from 'src/schemas/contas.schemas';

@Module({
  imports: [MongooseModule.forFeature([{ name: Accounts.name, schema: AccountsSchema }])],
  controllers: [ContasController],
  providers: [ContasService],
  exports: [ContasModule]
})
export class ContasModule {}

