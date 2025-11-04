import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { User } from './entity/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';




@Injectable()
export class UserService {


   constructor( @InjectRepository(User) private userRepository: Repository<User>){}


   async create(createUserDto: CreateUserDto): Promise<User>{
       const {email, password} = createUserDto;


       const userExists = await this.userRepository.findOne({where: {email}});
       if(userExists){
           throw new ConflictException('Este e-mail já está em uso.')
       }


       const salt = await bcrypt.genSalt();
