import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { User } from "./schema/user.schema";
import { CreateUserdto } from "./dto/create-user.dto";

@Injectable()
export class AuthService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  async register(createUserDto: CreateUserdto): Promise<{ message: string }> {

    const { username, password, email } = createUserDto;
    
    const foundeuser = await this.userModel.findOne({ where: { email } });
   


    return { message: "User registered " };
  }
}
