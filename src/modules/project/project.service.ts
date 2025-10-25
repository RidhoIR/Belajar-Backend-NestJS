import { Injectable, NotFoundException } from '@nestjs/common';
import { DeepPartial, IsNull, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from '../../entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity.js';

@Injectable()
export class ProjectService {
  constructor(@InjectRepository(Project) private repo: Repository<Project>) {}

  async create(dto: CreateProjectDto) {
    const entity = this.repo.create(dto as DeepPartial<Project>);
    return this.repo.save(entity);
  }

  async findAll(page = 1, limit = 10) {
    const [items, total] = await this.repo.findAndCount({
      where: { deleted_at: IsNull() },
      skip: (page - 1) * limit,
      take: limit,
      relations: ['user', 'tasks'],
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id, deleted_at: IsNull() },
      relations: ['user', 'tasks'],
    });
    if (!item) throw new NotFoundException('Project not found');
    return item;
  }

  async update(id: number, dto: UpdateProjectDto) {
    await this.repo.update({ id }, dto as QueryDeepPartialEntity<Project>);
    return this.findOne(id);
  }

  async softDelete(id: number) {
    const now = new Date();
    await this.repo.update({ id }, {
      deleted_at: now,
    } as QueryDeepPartialEntity<Project>);
    return { success: true };
  }
}
