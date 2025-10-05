import { Test, TestingModule } from '@nestjs/testing';
import { RidersCordinatesController } from './riders-cordinates.controller';

describe('RidersCordinatesController', () => {
  let controller: RidersCordinatesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RidersCordinatesController],
    }).compile();

    controller = module.get<RidersCordinatesController>(
      RidersCordinatesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
