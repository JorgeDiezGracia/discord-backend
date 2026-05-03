import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Guild } from '../guilds/guild.entity';
import { Message } from '../messages/message.entity';
import { Exclude } from 'class-transformer';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  password: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Guild, guild => guild.owner, { cascade: true, onDelete: 'CASCADE' })
guilds: Guild[];

@OneToMany(() => Message, message => message.author, { cascade: true, onDelete: 'CASCADE' })
messages: Message[];
}