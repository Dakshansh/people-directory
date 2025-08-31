import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, FilterQuery } from 'mongoose';
import { Person, PersonDocument } from './schemas/person.schema';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

@Injectable()
export class PeopleService {
  constructor(@InjectModel(Person.name) private personModel: Model<PersonDocument>) { }

  async create(dto: CreatePersonDto) {
    const created = new this.personModel(dto);
    return created.save();
  }

  async findAll(params: { q?: string; page?: number; limit?: number; includeDeleted?: boolean }) {
    const { q, page = 1, limit = 20, includeDeleted = false } = params;

    const filter: FilterQuery<Person> = includeDeleted ? {} : { deleted: { $ne: true } };

    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), 'i');
      Object.assign(filter, {
        $or: [
          { firstName: regex },
          { lastName: regex },
          { company: regex },
          { 'emails.address': regex },
          { 'phones.number': regex },
        ],
      });
    }

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.personModel.find(filter).sort({ lastName: 1, firstName: 1 }).skip(skip).limit(limit).lean(),
      this.personModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async findOne(id: string) {
    const doc = await this.personModel.findById(id).lean();
    if (!doc) throw new NotFoundException('Person not found');
    return doc;
  }

  async update(id: string, dto: UpdatePersonDto) {
    const updated = await this.personModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!updated) throw new NotFoundException('Person not found');
    return updated;
  }

  async softDelete(id: string) {
    const updated = await this.personModel
      .findByIdAndUpdate(id, { deleted: true, deletedAt: new Date() }, { new: true })
      .lean();
    if (!updated) throw new NotFoundException('Person not found');
    return updated;
  }

  async restore(id: string) {
    const updated = await this.personModel
      .findByIdAndUpdate(id, { deleted: false, deletedAt: undefined }, { new: true })
      .lean();
    if (!updated) throw new NotFoundException('Person not found');
    return updated;
  }

  async hardDelete(id: string) {
    const res = await this.personModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('Person not found');
    return { ok: true };
  }

  async bulkSoftDelete(ids: string[]) {
    await this.personModel.updateMany(
      { _id: { $in: ids } },
      { $set: { deleted: true, deletedAt: new Date() } }
    );
    return { ok: true };
  }

  async bulkRestore(ids: string[]) {
    await this.personModel.updateMany(
      { _id: { $in: ids } },
      { $set: { deleted: false }, $unset: { deletedAt: '' } }
    );
    return { ok: true };
  }
}