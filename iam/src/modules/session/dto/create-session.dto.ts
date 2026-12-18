import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsString, IsUUID, MinDate } from 'class-validator';

export class CreateSessionDto {
  @IsUUID()
  famliyId: string;

  @IsUUID()
  userId: string;

  @IsNotEmpty()
  @IsString()
  tokenHash:string;

  @Type(()=> Date)
  @IsDate()
  @MinDate(()=> new Date,{message:"expireIn must be in future date"})
  expireIn:Date;
}
