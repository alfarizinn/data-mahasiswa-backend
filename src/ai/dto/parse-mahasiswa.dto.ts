import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ParseMahasiswaDto {
  @IsString({ message: 'Teks harus berupa string' })
  @IsNotEmpty({ message: 'Teks tidak boleh kosong' })
  @MinLength(5, { message: 'Teks terlalu pendek (minimal 5 karakter)' })
  @MaxLength(500, { message: 'Teks terlalu panjang (maksimal 500 karakter)' })
  teks: string;
}