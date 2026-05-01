import { Entity,Column,PrimaryGeneratedColumn } from "typeorm";

@Entity('user')
export class User {
    @PrimaryGeneratedColumn()
    userId: number; // 主键自增

    @Column({ unique: true, comment: '用户名' })
    username: string;

    @Column({ type:'varchar',length:255,nullable:false, comment: '加密后的密码' })
    password: string;

    @Column({ comment: '邮箱' })
    email: string;

    @Column({ nullable: true, comment: '用户昵称' })
    nickname?: string;

    @Column({ default: () => 'CURRENT_TIMESTAMP', comment: '创建时间' })
    createTime: Date;

    @Column({ default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP', comment: '更新时间' })
    updateTime: Date;
}   