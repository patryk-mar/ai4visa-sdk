export interface ILogIssue {
  ContractType: string;
  pyStatusWork: string;
  pyID: string;
  pxUpdateDateTime: string;
  pxSaveDateTime: string;
  pyDescription: string;
}

export interface ChangeGoal {
  pyStatusWork: string;
  pyID: string;
  pxUpdateDateTime: string;
  pxSaveDateTime: string;
  pyDescription: string;
  pyLabel: string;
  pzInsKey: string;
}
