export interface ILoginResponse {
    data: {
      ISOCode: string;
      additionalInformation: {
        pronoun: string | null;
        profession: string | null;
        age: number;
      };
      areas: {
        category: string | null;
        subCategory: string | null;
      };
      countryCode: string;
      createdAt: string;
      email: string;
      expectations: {
        summary: string | null;
        goals: string | null;
      };
      firstName: string;
      fullName: string;
      id: string;
      isEmailVerified: boolean;
      isPhoneVerified: boolean;
      isProfileCompleted: boolean;
      imgUrl?: string;
      lastName: string;
      phone: string;
      session: {
        accessToken: string;
        refreshToken: string;
      };
      status: string;
      updatedAt: string;
      userName: string;
    };
    isSuccess: string;
    message: string;
    status: number;
  }