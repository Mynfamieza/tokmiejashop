import { ExpenseDeleteButton } from "@/components/dashboard/expense-delete-button";
import { Badge } from "@/components/ui/badge";
import {
  expenseCategoryLabel,
  formatExpenseDate,
  type Expense,
} from "@/lib/finance";
import { formatPrice } from "@/lib/utils";

export function ExpensesList({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-[2rem] border border-dashed border-cocoa-900/12 bg-white px-6 py-14 text-center shadow-soft">
        <p className="font-display text-xl font-semibold text-cocoa-900">
          No expenses recorded
        </p>
        <p className="text-sm text-cocoa-500">
          Use the form above to record your first expense.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-[2rem] border border-cocoa-900/6 bg-white shadow-card md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-cocoa-900/8 bg-peach-100/50 text-xs uppercase tracking-wider text-cocoa-500">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Date</th>
              <th className="px-5 py-3.5 font-semibold">Category</th>
              <th className="px-5 py-3.5 font-semibold">Description</th>
              <th className="px-5 py-3.5 font-semibold">Amount</th>
              <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cocoa-900/6">
            {expenses.map((expense) => (
              <tr
                key={expense.id}
                className="transition-colors hover:bg-peach-50/55"
              >
                <td className="px-5 py-3.5 text-cocoa-600">
                  {formatExpenseDate(expense.expense_date)}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant="neutral">
                    {expenseCategoryLabel(expense.category)}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 font-medium text-cocoa-800">
                  {expense.description}
                </td>
                <td className="px-5 py-3.5 font-display font-bold text-brand-700">
                  {formatPrice(expense.amount)}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end">
                    <ExpenseDeleteButton
                      id={expense.id}
                      description={expense.description}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="flex flex-col gap-3 md:hidden">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="rounded-[1.5rem] border border-cocoa-900/6 bg-white p-4 shadow-soft"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-cocoa-900">
                  {expense.description}
                </p>
                <p className="mt-0.5 text-xs text-cocoa-500">
                  {formatExpenseDate(expense.expense_date)}
                </p>
              </div>
              <ExpenseDeleteButton
                id={expense.id}
                description={expense.description}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <Badge variant="neutral">
                {expenseCategoryLabel(expense.category)}
              </Badge>
              <span className="font-display text-sm font-bold text-brand-700">
                {formatPrice(expense.amount)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
