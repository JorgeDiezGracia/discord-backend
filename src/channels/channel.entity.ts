import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Guild } from '../guilds/guild.entity';
import { Message } from '../messages/message.entity';

@Entity('channels')
export class Channel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 'text' })
  type: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Guild, guild => guild.channels)
  @JoinColumn({ name: 'guildId' })
  guild: Guild;

  @Column()
  guildId: string;

  @OneToMany(() => Message, message => message.channel)
  messages: Message[];
}