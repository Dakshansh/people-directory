import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsOptional, IsString, ValidateNested } from 'class-validator';

class PhoneDto {
  @IsString() label: string;
  @IsString() number: string;
}

class EmailDto {
  @IsString() label: string;
  @IsString() address: string;
}

class AddressDto {
  @IsString() line1: string;
  @IsOptional() @IsString() line2?: string;
  @IsString() city: string;
  @IsString() state: string;
  @IsString() country: string;
  @IsString() postalCode: string;
}

export class CreatePersonDto {
  @IsString() firstName: string;
  @IsString() lastName: string;
  @IsOptional() @IsString() jobTitle?: string;
  @IsOptional() @IsString() company?: string;

  @IsArray() @ValidateNested({ each: true }) @Type(() => PhoneDto) phones: PhoneDto[] = [];
  @IsArray() @ValidateNested({ each: true }) @Type(() => EmailDto) emails: EmailDto[] = [];
  @IsArray() @ValidateNested({ each: true }) @Type(() => AddressDto) addresses: AddressDto[] = [];

  @IsOptional() @IsBoolean() deleted?: boolean;
}