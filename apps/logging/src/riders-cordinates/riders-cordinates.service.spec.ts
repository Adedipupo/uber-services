import { Test, TestingModule } from '@nestjs/testing';
import { RidersCordinatesService } from './riders-cordinates.service';

describe('RidersCordinatesService', () => {
  let service: RidersCordinatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RidersCordinatesService],
    }).compile();

    service = module.get<RidersCordinatesService>(RidersCordinatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
