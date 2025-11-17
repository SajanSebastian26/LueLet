export class IgenMenuDto {

    menuId: string;

    description: string;

    routerLink: string;

    parentMenuId: string;

    menuType: string = "1";

    icon: string;

    isMegaMenu: boolean;

    displaySeq: number;

    interfaceYn: string = "N";

    coCode: string;

    tableName: string;

    openMultipleTab: string = "N";

    tableDesc: string;

    menuEnabled: string = "N";
    
    languageLabelCode: string;

    rightsGiven: string;

    submenu?: IgenMenuDto[];

    role:string;

    project: string;

}