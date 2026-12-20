using System.ComponentModel.DataAnnotations;

namespace Flipr.Enums;

public enum TransactionType
{
    [Display(Name="Contribution")]
    Contribution,

    [Display(Name="Refund")]
    Refund,

    [Display(Name="Income")]
    Income,

    [Display(Name="Expenditure")]
    Expenditure,

    [Display(Name="Personal Reimbursement")]
    PersonalReimbursement
}