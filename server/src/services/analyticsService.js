import prisma from "../config/db.js";

const getDashboardAnalytics = async (organizationId) => {
    const where = { organizationId };

    const [totalTickets, byStatus, byPriority] = await Promise.all([
        prisma.ticket.count({ where }),

        prisma.ticket.groupBy({
            by: ["status"],
            where,
            _count: { _all: true },
        }),

        prisma.ticket.groupBy({
            by: ["priority"],
            where,
            _count: { _all: true },
        }),
    ]);

    return {
        totalTickets,
        byStatus,
        byPriority,
    };
};

export { getDashboardAnalytics };