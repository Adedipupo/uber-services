import { Injectable } from '@nestjs/common';
import { CreateCordinatesDTO } from './dto/create-cordinate.dto';
import { InjectModel } from '@nestjs/mongoose';
import { RiderCordinate } from './schemas/riders-cordinates.schema';
import { Model } from 'mongoose';

@Injectable()
export class RidersCordinatesService {
  constructor(
    @InjectModel(RiderCordinate.name)
    private readonly riderCordinateModel: Model<RiderCordinate>
  ) {}
  async saveRidersCoordinates(createCordinatesDTO: CreateCordinatesDTO) {
    return await this.riderCordinateModel.create(createCordinatesDTO);
  }
  async getRidersCoordinates() {
    return await this.riderCordinateModel.find();
  }
}
