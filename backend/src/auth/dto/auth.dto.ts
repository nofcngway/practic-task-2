import { ApiProperty } from "@nestjs/swagger";

export class AuthResponseDTO {
	@ApiProperty({
		example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6Ikp...'
	})
	accessToken: string
}