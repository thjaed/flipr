using System.ComponentModel.DataAnnotations;

namespace Flipr.Enums;

public enum TransactionType
{
    [Display(Name="Income")]
    Income,

    [Display(Name="Purchase")]
    Purchase,

    [Display(Name="Refund")]
    Refund,

    [Display(Name="Customer Refund")]
    CustomerRefund,

    [Display(Name="Withdrawal")]
    Withdrawal,

    [Display(Name="Other")]
    Other,
}