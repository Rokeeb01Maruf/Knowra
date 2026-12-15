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

export interface organizeProfileType {
    userId: string,
    bio: string,
    project_title: string | undefined,
    project_description: string | undefined,
    project_link: string | undefined,
    language_name: string,
    language_level: string,
    skill_name: string,
    skill_level: string,
    imageUrl: string,
    coverUrl: string,
    profileUrl: string
}

export interface createProfileType {
    user_id: string,
    profile_url: string,
    cover_url: string,
    bio: string,
    projects: {
        title: string,
        description: string,
        link: string,
        image_url: string
    },
    languages: {
        name: string,
        level: string
    },
    skills: {
        categoryId: string,
        level: string
    }
}