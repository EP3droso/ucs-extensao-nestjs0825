import { Controller, Get, UseGuards, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { AuthGuard } from 'src/guards/auth/auth.guard'; 


@Controller('clientes')
export class ClientesController {
    constructor(private readonly clientesService: ClientesService) {}

    @UseGuards(AuthGuard)
    @Post()
    create(@Body() cliente: any) {
    return this.clientesService.create(cliente);
    }

    @UseGuards(AuthGuard)
    @Get()
    findAll() {
    return this.clientesService.findAll();
    }

    @UseGuards(AuthGuard)
    @Get(':id')
    findOne(@Param('id') id: number) {
    return this.clientesService.findOne(id);
    }

    @UseGuards(AuthGuard)
    @Put(':id')
    update(@Param('id') id: number, @Body() cliente: any) {
    return this.clientesService.update(id, cliente);
    }

    @UseGuards(AuthGuard)
    @Delete(':id')
    remove(@Param('id') id: number) {
    return this.clientesService.remove(id);
    }
}
