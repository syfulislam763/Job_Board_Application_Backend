import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { JobsService } from './jobs.service';
import { CreateJobDto, UpdateJobDto, JobQueryDto } from './job.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Jobs')
@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  // ── PUBLIC ───────────────────────────────────────────────────────────────

  @Get()
  @ApiOperation({
    summary: 'Get all jobs with search, filter & pagination (public)',
    description: `
**Query Parameters:**
- \`search\` — full-text search by job title / description
- \`location\` — partial match (e.g. "San Francisco" matches "San Francisco, CA")
- \`category\` — exact match (e.g. "Engineering")
- \`type\` — exact match (e.g. "Full-time")
- \`status\` — one of: active | draft | closed (default: active)
- \`page\` — page number, default 1
- \`limit\` — results per page, default 10, max 50
    `,
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated list of jobs with embedded company data',
    schema: {
      example: {
        data: [
          {
            _id: '664abc...',
            title: 'Senior Backend Engineer',
            location: 'San Francisco, CA',
            company: { name: 'Acme Corp', industry: 'Technology' },
          },
        ],
        meta: { total: 42, page: 1, limit: 10, totalPages: 5 },
      },
    },
  })
  findAll(@Query() query: JobQueryDto) {
    return this.jobsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a single job by ID with full company details (public)',
  })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the job' })
  @ApiResponse({ status: 200, description: 'Job data with embedded company' })
  @ApiResponse({ status: 404, description: 'Job not found' })
  findOne(@Param('id') id: string) {
    return this.jobsService.findOne(id);
  }

  @Get('company/:companyId')
  @ApiOperation({
    summary: 'Get all active jobs for a specific company (public)',
  })
  @ApiParam({ name: 'companyId', description: 'MongoDB ObjectId of the company' })
  @ApiResponse({ status: 200, description: 'List of active jobs for that company' })
  @ApiResponse({ status: 404, description: 'Company not found' })
  findByCompany(@Param('companyId') companyId: string) {
    return this.jobsService.findByCompany(companyId);
  }

  // ── PROTECTED ────────────────────────────────────────────────────────────

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Create a job (requires login)',
    description:
      'You must be logged in. Provide the `companyId` of an existing company to link this job to.',
  })
  @ApiResponse({ status: 201, description: 'Job created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Company not found' })
  create(
    @Body() dto: CreateJobDto,
    @CurrentUser() user: { _id: string },
  ) {
    return this.jobsService.create(dto, user._id.toString());
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Update a job (requires login, must be job creator)',
  })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the job' })
  @ApiResponse({ status: 200, description: 'Job updated' })
  @ApiResponse({ status: 403, description: 'Forbidden — you did not create this job' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateJobDto,
    @CurrentUser() user: { _id: string },
  ) {
    return this.jobsService.update(id, dto, user._id.toString());
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Delete a job (requires login, must be job creator)',
  })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the job' })
  @ApiResponse({ status: 200, description: 'Job deleted' })
  @ApiResponse({ status: 403, description: 'Forbidden — you did not create this job' })
  remove(@Param('id') id: string, @CurrentUser() user: { _id: string }) {
    return this.jobsService.remove(id, user._id.toString());
  }
}
