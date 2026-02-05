import axios from 'axios';
import type { AxiosInstance } from 'axios';
import { API_BASE_URL, ENDPOINTS } from '../constants/api';
import type { Character, Spell } from '../types';

class HarryPotterApiService {
  private apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });
  }

  /**
   * Get all characters
   */
  async getAllCharacters(): Promise<Character[]> {
    try {
      const response = await this.apiClient.get<Character[]>(ENDPOINTS.characters);
      return response.data;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }

  /**
   * Get a specific character by ID
   */
  async getCharacterById(id: string): Promise<Character | null> {
    try {
      const response = await this.apiClient.get<Character>(
        `${ENDPOINTS.character_by_id}/${id}`
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }

  /**
   * Get all students
   */
  async getStudents(): Promise<Character[]> {
    try {
      const response = await this.apiClient.get<Character[]>(ENDPOINTS.students);
      return response.data;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }

  /**
   * Get all staff members
   */
  async getStaff(): Promise<Character[]> {
    try {
      const response = await this.apiClient.get<Character[]>(ENDPOINTS.staff);
      return response.data;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }

  /**
   * Get characters from a specific house
   */
  async getCharactersByHouse(house: string): Promise<Character[]> {
    try {
      const response = await this.apiClient.get<Character[]>(
        `${ENDPOINTS.house}/${house}`
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }

  /**
   * Get all spells
   */
  async getSpells(): Promise<Spell[]> {
    try {
      const response = await this.apiClient.get<Spell[]>(ENDPOINTS.spells);
      return response.data;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }

  /**
   * Handle API errors
   */
  private handleError(error: unknown): void {
    if (axios.isAxiosError(error)) {
      console.error('API Error:', error.response?.status, error.message);
    } else {
      console.error('Unexpected error:', error);
    }
  }
}

export default new HarryPotterApiService();
