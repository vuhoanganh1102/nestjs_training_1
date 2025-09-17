import { forwardRef, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { locationDataSource } from 'db/data-source';
import { MemberModule } from './member/member.module';
import { SocketIOModule } from './shared/sockerIO/socketIO.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [],
      useFactory: () => locationDataSource,
    }),
    forwardRef(() => MemberModule),
    forwardRef(() => SocketIOModule),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
