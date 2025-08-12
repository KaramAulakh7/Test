export interface UserModel {
    coachConfig: any;
    imgUrl: string;
    avatar: string;
    id: string;
    activationCode: string;
    additionalInformation: {
      pronoun: string | null;
      profession: string | null;
      age: number;
    };
    areas: {
      category: string | null;
      subCategory: string | null;
    };
    authMethod: string;
    countryCode: string;
    createdAt: string;
    email: string;
    expectations: {
      summary: string | null;
      goals: string | null;
    };
    firstName: string;
    fullName: string;
    isEmailVerified: boolean;
    ISOCode: string;
    isPhoneVerified: boolean;
    isProfileCompleted: boolean;
    lastAccess: string;
    lastName: string;
    notificationCount: number;
    password: string;
    phone: string;
  }