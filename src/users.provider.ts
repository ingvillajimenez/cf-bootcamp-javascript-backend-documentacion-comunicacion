import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './user.dto';

/**
 * UsersService manages the data and logic of users
 */
@Injectable()
export class UsersService {
  private users = [];

  /**
   * Creates a new user and stores it in the array.
   * @param createUserDto - The DTO containing user data.
   * @returns  The created user object.
   */
  createUser(createUserDto: CreateUserDto): CreateUserDto {
    this.users.push(createUserDto);
    return createUserDto;
  }

  /**
   * Retrieves all users.
   * @returns An array of user objects.
   */
  getAllUsers(): CreateUserDto[] {
    return this.users;
  }

  /**
   * Retrieves a user by their ID.
   * @param id - The ID of the user to retrieve
   * @returns The user object if found, or null
   */
  getUserById(id: string): CreateUserDto | null {
    return this.users.find((user) => user.id === id) || null;
  }
}
