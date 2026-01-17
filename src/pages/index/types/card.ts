export interface CardDTO {
    alt_description: string | null; // alt_description은 null일 수 있음
    blur_hash: string;
    color: string;
    created_at: string;
    current_user_collections: any[]; // 빈 배열, 구체적인 타입으로 수정 가능
    description: string | null; // description은 null일 수 있음
    height: number;
    id: string;
    liked_by_user: boolean;
    likes: number;
    links: Link;
    promoted_at?: string | null; // promoted_at은 null일 수 있음
    slug: string;
    sponsorship?: string | null; // sponsorship은 null일 수 있음
    tags: Tag[];
    topic_submissions: any; // 구체적인 타입으로 수정 가능
    updated_at: string;
    urls: Url;
    user: User; // 사용자 정보를 별도의 인터페이스로 정의
    width: number;
}

interface Link {
    download: string;
    download_location: string;
    html: string;
    self: string;
}

export interface Tag {
    source: {
        ancestry: any
        cover_photo: any
        description: string
        meta_description: string
        meta_title: string
        subtitle: string
        title: string
    }
    title: string
    type: string
}

interface Url {
    full: string;
    raw: string;
    regular: string;
    small: string;
    small_s3: string;
    thumb: string;
}

interface User {
    id: string;
    username: string;
    name: string;
    portfolio_url: string | null; // portfolio_url은 null일 수 있음
    profile_image: ProfileImage;
}

interface ProfileImage {
    small: string;
    medium: string;
    large: string;
}