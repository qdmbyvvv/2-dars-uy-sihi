import { AllowNull, Column, Model, Table } from 'sequelize-typescript';

@Table
export class User extends Model {
  @Column
  username: string;

  @Column
  password: string;
    @Column
  email: string;
      @Column({allowNull: true, defaultValue: null })
  otp: string;
      @Column({defaultValue: false })
  isverify: boolean;
      @Column({allowNull: true, defaultValue: Date.now() })
  otpTime: Number;

 
}