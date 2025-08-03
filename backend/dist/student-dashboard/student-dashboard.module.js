"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentDashboardModule = void 0;
const common_1 = require("@nestjs/common");
const student_dashboard_service_1 = require("./student-dashboard.service");
const student_dashboard_controller_1 = require("./student-dashboard.controller");
const prisma_service_1 = require("../prisma/prisma.service");
let StudentDashboardModule = class StudentDashboardModule {
};
exports.StudentDashboardModule = StudentDashboardModule;
exports.StudentDashboardModule = StudentDashboardModule = __decorate([
    (0, common_1.Module)({
        controllers: [student_dashboard_controller_1.StudentDashboardController],
        providers: [student_dashboard_service_1.StudentDashboardService, prisma_service_1.PrismaService],
    })
], StudentDashboardModule);
//# sourceMappingURL=student-dashboard.module.js.map