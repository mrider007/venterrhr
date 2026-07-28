"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { formatErrorMessage } from "@/lib/axios";
import {
  fetchMembers,
  createInvite,
  kickMember,
  updateMemberRole,
} from "@/store/dashboardSlice";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { BusinessRole } from "@/types/auth";

export function MembersTab() {
  const dispatch = useAppDispatch();
  const { members, loading, error } = useAppSelector((state) => state.dashboard);
  const currentRole = useAppSelector((state) => state.auth.role || state.auth.profile?.businessRole);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<BusinessRole>("employee");
  const [inviteDepartmentId, setInviteDepartmentId] = useState<string>("");
  const [inviteSuccess, setInviteSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchMembers());
  }, [dispatch]);

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    setIsSubmitting(true);
    setInviteSuccess(null);
    setActionError(null);

    const result = await dispatch(
      createInvite({
        email: inviteEmail.trim(),
        role: inviteRole,
        departmentId: inviteDepartmentId ? Number(inviteDepartmentId) : undefined,
      })
    );

    setIsSubmitting(false);

    if (createInvite.fulfilled.match(result)) {
      const msg = `Invitation sent to ${inviteEmail}!`;
      setInviteSuccess(msg);
      toast.success(msg);
      setInviteEmail("");
      setInviteDepartmentId("");
    } else {
      const errMsg = formatErrorMessage(result.payload || "Failed to send invitation.");
      setActionError(errMsg);
      toast.error(errMsg);
    }
  };

  const handleKick = async (userId: number, username: string) => {
    if (!confirm(`Are you sure you want to remove ${username} from the workspace?`)) return;
    setActionError(null);
    const result = await dispatch(kickMember(userId));
    if (kickMember.fulfilled.match(result)) {
      toast.success(`Removed ${username} from workspace.`);
    } else if (kickMember.rejected.match(result)) {
      const errMsg = formatErrorMessage(result.payload || "Failed to remove member.");
      setActionError(errMsg);
      toast.error(errMsg);
    }
  };

  const handleRoleChange = async (userId: number, newRole: BusinessRole) => {
    setActionError(null);
    const result = await dispatch(updateMemberRole({ userId, role: newRole }));
    if (updateMemberRole.fulfilled.match(result)) {
      toast.success(`Role updated to ${newRole}.`);
    } else if (updateMemberRole.rejected.match(result)) {
      const errMsg = formatErrorMessage(result.payload || "Failed to update role.");
      setActionError(errMsg);
      toast.error(errMsg);
    }
  };

  const canEditRoles = currentRole === "admin";
  const canKick = currentRole === "admin" || currentRole === "moderator";

  return (
    <div className="space-y-6">
      {/* Invite Box */}
      {(currentRole === "admin" || currentRole === "moderator") && (
        <Card className="space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-foreground">Invite Employees to Workspace</h3>
            <p className="text-xs text-gray-text mt-0.5">
              Send an invitation email to add new team members or moderators.
            </p>
          </div>

          {inviteSuccess && (
            <div className="p-3 rounded-xl bg-brand-green/10 border border-brand-green/20 text-brand-green text-xs font-semibold">
              ✅ {inviteSuccess}
            </div>
          )}

          {actionError && (
            <div className="p-3 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-semibold">
              ⚠️ {actionError}
            </div>
          )}

          <form onSubmit={handleSendInvite} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="email"
              required
              placeholder="employee@company.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="sm:col-span-2 px-3.5 py-2.5 text-xs rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/40"
            />

            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as BusinessRole)}
              className="px-3.5 py-2.5 text-xs rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/40"
            >
              <option value="employee">Employee</option>
              <option value="moderator">Moderator</option>
              {currentRole === "admin" && <option value="admin">Admin</option>}
            </select>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2.5 bg-brand-purple hover:bg-brand-purple/90 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? "Sending..." : "Send Invite"}
            </button>
          </form>
        </Card>
      )}

      {/* Directory Table */}
      <Card className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-foreground">Workspace Employee Directory</h3>
            <p className="text-xs text-gray-text">Active members and their organization roles</p>
          </div>
          <span className="text-xs font-extrabold text-brand-purple">
            Total Members: {members?.length || 0}
          </span>
        </div>

        {loading && !members && (
          <div className="h-40 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border-2 border-brand-purple/20 border-t-brand-purple animate-spin" />
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs">
            {typeof error === "string" ? error : JSON.stringify(error)}
          </div>
        )}

        {members && members.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-card-border text-gray-text uppercase font-bold text-[10px] tracking-wider">
                  <th className="py-3 px-3">User</th>
                  <th className="py-3 px-3">Email</th>
                  <th className="py-3 px-3">Department</th>
                  <th className="py-3 px-3">Role</th>
                  <th className="py-3 px-3">Status</th>
                  {canKick && <th className="py-3 px-3 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border/50">
                {members.map((m) => {
                  const isWorkspaceAdmin = m.role === "admin";
                  const canKickThisUser =
                    canKick &&
                    !isWorkspaceAdmin &&
                    (currentRole === "admin" || m.role === "employee");

                  return (
                    <tr key={m.id || m.userId} className="hover:bg-gray-light/5 transition-colors">
                      <td className="py-3 px-3 font-extrabold text-foreground">
                        {m.user?.firstname ? `${m.user.firstname} ${m.user.lastname || ""}` : m.user?.username || `User #${m.userId}`}
                      </td>
                      <td className="py-3 px-3 text-gray-text font-mono">{m.user?.email || "—"}</td>
                      <td className="py-3 px-3 font-semibold text-foreground">
                        {m.department?.name || "Unassigned"}
                      </td>
                      <td className="py-3 px-3">
                        {canEditRoles && !isWorkspaceAdmin ? (
                          <select
                            value={m.role}
                            onChange={(e) => handleRoleChange(m.userId || m.user?.id, e.target.value as BusinessRole)}
                            className="bg-background border border-card-border rounded-lg text-xs font-bold px-2 py-1"
                          >
                            <option value="employee">Employee</option>
                            <option value="moderator">Moderator</option>
                          </select>
                        ) : (
                          <span className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${
                            m.role === "admin"
                              ? "bg-brand-purple/15 text-brand-purple"
                              : m.role === "moderator"
                              ? "bg-brand-gold/15 text-brand-gold"
                              : "bg-gray-light/20 text-gray-text"
                          }`}>
                            {m.role}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <Badge level={m.status === "active" ? "low" : "medium"} label={m.status || "active"} />
                      </td>
                      {canKick && (
                        <td className="py-3 px-3 text-right">
                          {canKickThisUser && (
                            <button
                              onClick={() => handleKick(m.userId || m.user?.id, m.user?.username || m.user?.email || "User")}
                              className="px-2.5 py-1 text-[11px] font-extrabold text-brand-red hover:bg-brand-red/10 rounded-lg transition-colors cursor-pointer"
                            >
                              Remove
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

export default MembersTab;
