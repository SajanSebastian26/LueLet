export declare class MenuFormatDto {
    label: string;
    icon: string;
    langaugeLabelCode: string;
    data: MenuDataDto;
    items?: MenuFormatDto[];
    routerLink?: string;
    menuId?: string;
    isExpanded?:boolean;
    isSideMenu?:boolean;
}
export declare class MenuDataDto {
    menuId: string;
    description: string;
    langaugeLabelCode: string;
    rightsGiven: string;
}