import * as _orpc_contract from '@orpc/contract';
import { z } from 'zod';

declare const SessionUserSchema: z.ZodOptional<z.ZodObject<{
    id: z.ZodString;
    email: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
declare const TodoSchema: z.ZodObject<{
    id: z.ZodNumber;
    text: z.ZodString;
    completed: z.ZodBoolean;
}, z.core.$strip>;
declare const HealthCheck: _orpc_contract.ContractProcedureBuilderWithOutput<_orpc_contract.Schema<unknown, unknown>, z.ZodLiteral<"OK">, Record<never, never>, Record<never, never>>;
declare const PrivateData: _orpc_contract.ContractProcedureBuilderWithOutput<_orpc_contract.Schema<unknown, unknown>, z.ZodObject<{
    message: z.ZodLiteral<"This is private">;
    user: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        email: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, Record<never, never>, Record<never, never>>;
declare const TodoList: _orpc_contract.ContractProcedureBuilderWithOutput<_orpc_contract.Schema<unknown, unknown>, z.ZodArray<z.ZodObject<{
    id: z.ZodNumber;
    text: z.ZodString;
    completed: z.ZodBoolean;
}, z.core.$strip>>, Record<never, never>, Record<never, never>>;
declare const TodoCreate: _orpc_contract.ContractProcedureBuilderWithInputOutput<z.ZodObject<{
    text: z.ZodString;
}, z.core.$strip>, z.ZodUnknown, Record<never, never>, Record<never, never>>;
declare const TodoToggle: _orpc_contract.ContractProcedureBuilderWithInputOutput<z.ZodObject<{
    id: z.ZodNumber;
    completed: z.ZodBoolean;
}, z.core.$strip>, z.ZodUnknown, Record<never, never>, Record<never, never>>;
declare const TodoDelete: _orpc_contract.ContractProcedureBuilderWithInputOutput<z.ZodObject<{
    id: z.ZodNumber;
}, z.core.$strip>, z.ZodUnknown, Record<never, never>, Record<never, never>>;
declare const contract: {
    healthCheck: _orpc_contract.ContractProcedureBuilderWithOutput<_orpc_contract.Schema<unknown, unknown>, z.ZodLiteral<"OK">, Record<never, never>, Record<never, never>>;
    privateData: _orpc_contract.ContractProcedureBuilderWithOutput<_orpc_contract.Schema<unknown, unknown>, z.ZodObject<{
        message: z.ZodLiteral<"This is private">;
        user: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            email: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    todo: {
        getAll: _orpc_contract.ContractProcedureBuilderWithOutput<_orpc_contract.Schema<unknown, unknown>, z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            text: z.ZodString;
            completed: z.ZodBoolean;
        }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
        create: _orpc_contract.ContractProcedureBuilderWithInputOutput<z.ZodObject<{
            text: z.ZodString;
        }, z.core.$strip>, z.ZodUnknown, Record<never, never>, Record<never, never>>;
        toggle: _orpc_contract.ContractProcedureBuilderWithInputOutput<z.ZodObject<{
            id: z.ZodNumber;
            completed: z.ZodBoolean;
        }, z.core.$strip>, z.ZodUnknown, Record<never, never>, Record<never, never>>;
        delete: _orpc_contract.ContractProcedureBuilderWithInputOutput<z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strip>, z.ZodUnknown, Record<never, never>, Record<never, never>>;
    };
};
type Contract = typeof contract;

export { type Contract, HealthCheck, PrivateData, SessionUserSchema, TodoCreate, TodoDelete, TodoList, TodoSchema, TodoToggle, contract };
