export interface userType {
    first_name: string,
    last_name: string,
    password: string,
    email: string
}

export interface generateUserTokentype {
    id: string,
    is_active: boolean
}

type Level = "beginner" | "intermediate" | "advance"

export interface organizeProfileType {
    userId: string,
    bio: string,
    project_title: string | undefined,
    project_description: string,
    project_link: string,
    language_name: string,
    language_level: Level,
    skill_category: string,
    skill_name: string,
    skill_level: Level,
    imageUrl: string | undefined,
    coverUrl: string,
    profileUrl: string
}


export interface createProfileType {
    user_id: string,
    profile_url: string,
    cover_url: string,
    bio: string,
    projects?: {
        title: string,
        description: string,
        link: string,
        image_url: string
    } | undefined,
    languages: {
        name: string,
        level: Level
    },
    skills: {
        name: string,
        categoryId: string,
        level: Level
    }
}

export interface skillType {
    name: string,
    categoryId: string,
    level: Level,
    userId : string
}

export interface languageType {
    name: string,
    level: Level,
    userId : string
}