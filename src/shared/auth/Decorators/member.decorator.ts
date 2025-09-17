import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const User = createParamDecorator((ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  const member = request['member'];

  return member ? member : null;
});
