import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { PeopleService } from './people.service';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

@Controller('people')
export class PeopleController {
  constructor(private readonly peopleService: PeopleService) {}

  @Post()
  create(@Body() dto: CreatePersonDto) {
    return this.peopleService.create(dto);
  }

  @Get()
  findAll(
    @Query('q') q?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
    @Query('includeDeleted') includeDeleted = 'false'
  ) {
    return this.peopleService.findAll({ q, page: Number(page), limit: Number(limit), includeDeleted: includeDeleted === 'true' });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.peopleService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePersonDto) {
    return this.peopleService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.peopleService.softDelete(id);
  }

  @Delete(':id/hard')
  hardRemove(@Param('id') id: string) {
    return this.peopleService.hardDelete(id);
  }

  @Post(':id/restore')
  restore(@Param('id') id: string) {
    return this.peopleService.restore(id);
  }

  @Post('bulk-delete')
  bulkDelete(@Body() body: { ids: string[] }) {
    return this.peopleService.bulkSoftDelete(body.ids);
  }

  @Post('bulk-restore')
  bulkRestore(@Body() body: { ids: string[] }) {
    return this.peopleService.bulkRestore(body.ids);
  }
}