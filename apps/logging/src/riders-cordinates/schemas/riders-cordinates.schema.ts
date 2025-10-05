import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RiderCordinateDocument = HydratedDocument<RiderCordinate>;

@Schema()
export class RiderCordinate {
  @Prop({ required: true })
  lat: number;
  @Prop({ required: true })
  lng: number;
  @Prop({ required: true })
  rider: string;
}

export const RiderCordinateSchema =
  SchemaFactory.createForClass(RiderCordinate);
