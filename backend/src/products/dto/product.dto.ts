import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReviewDto {
  @ApiProperty()
  rating: number;

  @ApiProperty()
  comment: string;

  @ApiProperty()
  date: string;

  @ApiProperty()
  reviewerName: string;

  @ApiProperty()
  reviewerEmail: string;
}

export class ProductListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  category: string;

  @ApiProperty()
  thumbnail: string;
}

export class ProductDto extends ProductListItemDto {
  @ApiProperty()
  description: string;

  @ApiProperty()
  images: string[];

  @ApiProperty()
  rating: number;

  @ApiProperty()
  discountPercentage: number;

  @ApiProperty()
  stock: number;

  @ApiPropertyOptional()
  availabilityStatus?: string;

  @ApiPropertyOptional()
  brand?: string;

  @ApiProperty()
  sku: string;

  @ApiPropertyOptional()
  warrantyInformation?: string;

  @ApiPropertyOptional()
  shippingInformation?: string;

  @ApiPropertyOptional()
  returnPolicy?: string;

  @ApiProperty({ type: [ReviewDto] })
  reviews: ReviewDto[];
}
