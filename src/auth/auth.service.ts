import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { rolesEnums } from './generics/roles.enum.js';
import * as bcrypt from "bcrypt";
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(@InjectRepository(UserEntity) private userRepo: Repository<UserEntity>, private jwtService: JwtService) {

    }

    async signUp(credentials: any) {
        let roleDesigned;
        if (await this.userRepo.count() == 0) {
            roleDesigned = rolesEnums.ROLE_ADMIN;
        }
        else {
            roleDesigned = rolesEnums.ROLE_USER
        }


        let newUser = this.userRepo.create({
            email: credentials.email,
            username: credentials.username,
            salt: await bcrypt.genSalt(),
            role: roleDesigned
        });

        newUser.password = await bcrypt.hash(credentials.password, newUser.salt);
        return await this.userRepo.save(newUser);
    }

    async signin(credentials: any) {
        // let identifiant = credentials.identifiant;
        // let password = credentials.password;
        let { identifiant, password } = credentials;

        let qb = this.userRepo.createQueryBuilder('user');
        let selectedUser = await qb.select('user')
            .where("user.username = :ident OR user.email = :ident", { ident: identifiant })
            .getOne();

        if (!selectedUser)
            // throw new NotFoundException("Aucun utilisateur avec l'identifiant " + identifiant);
            throw new NotFoundException("Identifiant et/ou mot de passe invlaides");

        else {
            let mdpValide = await bcrypt.compare(password, selectedUser.password)
            if (!mdpValide) {
                throw new NotFoundException("Identifiant et/ou mot de passe invlaides");
                // throw new NotFoundException("Mot de passe erroné ");

            }
            else {
                // Authentication réussie
                let token = this.jwtService.sign({
                    // username: selectedUser.username,
                    // email: selectedUser.email,
                    // role: selectedUser.role,
                    id: selectedUser.id
                })

                return {
                    access_token: token,
                    id: selectedUser.id
                }
            }
        }



    }
}
