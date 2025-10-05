import { IsNotEmpty } from 'class-validator';

export class CreateCordinatesDTO {
  @IsNotEmpty()
  lat: number;

  @IsNotEmpty()
  lng: number;

  @IsNotEmpty()
  rider: string;
}
