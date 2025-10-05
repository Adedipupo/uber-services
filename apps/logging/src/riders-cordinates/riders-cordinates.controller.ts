import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateCordinatesDTO } from './dto/create-cordinate.dto';
import { RidersCordinatesService } from './riders-cordinates.service';

@Controller('riders-cordinates')
export class RidersCordinatesController {
  constructor(private cordinateService: RidersCordinatesService) {}
  @Get()
  async getRidersCordinates() {
    return this.cordinateService.getRidersCoordinates();
  }

  @Post()
  async saveCordinates(
    @Body()
    createCordinateDTO: CreateCordinatesDTO,
  ) {
    return this.cordinateService.saveRidersCoordinates(createCordinateDTO);
  }
}
