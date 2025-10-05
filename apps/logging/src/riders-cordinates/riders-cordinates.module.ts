import { Module } from '@nestjs/common';
import { RidersCordinatesController } from './riders-cordinates.controller';
import { RidersCordinatesService } from './riders-cordinates.service';
import { MongooseModule } from '@nestjs/mongoose';
import {
  RiderCordinate,
  RiderCordinateSchema,
} from './schemas/riders-cordinates.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RiderCordinate.name, schema: RiderCordinateSchema },
    ]),
  ],
  controllers: [RidersCordinatesController],
  providers: [RidersCordinatesService],
})
export class RidersCordinatesModule {}
