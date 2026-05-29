export enum CONSULT_STATUS {
    // 未提交
    NOT_SUBMITTED = 0,

    // 待审核
    PENDING_REVIEW = 1,

    // 已驳回
    REJECTED = 2,

    // 待受理
    PENDING_ACCEPT = 3,

    // 未通过
    NOT_PASSED = 4,

    // 待会诊
    PENDING_CONSULT = 5,

    // 待完善
    PENDING_IMPROVE = 6,

    // 进行中
    IN_PROGRESS = 7,

    // 待总结
    PENDING_SUMMARY = 8,

    // 已取消
    CANCELLED = 9,

    // 审核通过
    PASS = 10,
}
