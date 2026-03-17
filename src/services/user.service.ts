import { userRepository } from '../repositories/user.repository';

export class UserService {
    async getUserById(id: string) {
        const user = await userRepository.findById(id);
        if (!user) {
            throw new Error('User not found');
        }
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
}

export const userService = new UserService();
