export class SBTransferDto {

    bankId: string;

    sourceCode: string

    sourceAcNo: string

    targetCode: string

    targetAcNo: string

    amount: string | any;
    
    trPin:string

    chtNo: any

    insno:number

    qrPayment? : string;
}