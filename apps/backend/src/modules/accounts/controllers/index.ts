import type { TypedRequest, TypedResponse } from "@core/types/http";
import { AccountsService } from "../services";
import type {
  CreateAccountInput,
  UpdateAccountInput,
  SearchAccountsInput,
  AccountIdParam,
} from "../schemas";

export class AccountsController {
  private service = new AccountsService();

  getAll = async (
    req: TypedRequest<never, never, SearchAccountsInput>,
    res: TypedResponse<Awaited<ReturnType<AccountsService["getAll"]>>>,
  ): Promise<void> => {
    const accounts = await this.service.getAll(req.query);
    res.json({ success: true, data: accounts });
  };

  getTree = async (
    req: TypedRequest<never, never, SearchAccountsInput>,
    res: TypedResponse<Awaited<ReturnType<AccountsService["getTree"]>>>,
  ): Promise<void> => {
    const accounts = await this.service.getTree(req.query);
    res.json({ success: true, data: accounts });
  };

  getParentAccounts = async (
    _req: TypedRequest,
    res: TypedResponse<
      Awaited<ReturnType<AccountsService["getParentAccounts"]>>
    >,
  ): Promise<void> => {
    const accounts = await this.service.getParentAccounts();
    res.json({ success: true, data: accounts });
  };

  getById = async (
    req: TypedRequest<AccountIdParam, never, { includeBalances?: string }>,
    res: TypedResponse<Awaited<ReturnType<AccountsService["getById"]>>>,
  ): Promise<void> => {
    const { id } = req.params;
    const includeBalances = req.query.includeBalances === "true";

    const account = await this.service.getById(id, includeBalances);
    res.json({ success: true, data: account });
  };

  create = async (
    req: TypedRequest<never, CreateAccountInput>,
    res: TypedResponse<Awaited<ReturnType<AccountsService["create"]>>>,
  ): Promise<void> => {
    const account = await this.service.create(req.body);
    res.status(201).json({ success: true, data: account });
  };

  update = async (
    req: TypedRequest<AccountIdParam, UpdateAccountInput>,
    res: TypedResponse<Awaited<ReturnType<AccountsService["update"]>>>,
  ): Promise<void> => {
    const { id } = req.params;
    const account = await this.service.update(id, req.body);
    res.json({ success: true, data: account });
  };

  delete = async (
    req: TypedRequest<AccountIdParam>,
    res: TypedResponse<null>,
  ): Promise<void> => {
    await this.service.delete(req.params.id);
    res.json({ success: true, data: null });
  };
}
