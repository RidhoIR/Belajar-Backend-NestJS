import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  due_date?: Date;

  @IsNotEmpty()
  @IsNumber()
  project_id: number;
}
