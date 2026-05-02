import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useJobs } from '../context/JobContext';
import { Users, Mail, Trash2, Shield, Clock, CheckCircle, Plus, X, Copy } from 'lucide-react';

interface Member {
    id: string; // organization_member id
    user_id: string;
    role: string;
    profile?: {
        full_name: string;
        email: string;
        avatar_url?: string;
    };
}

interface Invitation {
    id: string;
    email: string;
    full_name: string;
    role: string;
    status: string;
    created_at: string;
    token: string;
}

const TeamSettings: React.FC = () => {
    const { organizationId, user } = useJobs();
    const [members, setMembers] = useState<Member[]>([]);
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    const [loading, setLoading] = useState(true);
    const [inviteEmail, setInviteEmail] = useState('');
    const [inviteFullName, setInviteFullName] = useState('');
    const [inviteRole, setInviteRole] = useState('member');
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        if (organizationId) {
            fetchTeamData();
        }
    }, [organizationId]);

    const fetchTeamData = async () => {
        try {
            setLoading(true);

            // Fetch Members
            const { data: orgMembers, error: orgError } = await supabase
                .from('organization_members')
                .select('*')
                .eq('organization_id', organizationId);

            if (orgError) throw orgError;

            if (orgMembers && orgMembers.length > 0) {
                const userIds = orgMembers.map(m => m.user_id);
                const { data: profilesData, error: profilesError } = await supabase
                    .from('profiles')
                    .select('*')
                    .in('id', userIds);

                if (profilesError) throw profilesError;

                const combinedMembers = orgMembers.map(member => ({
                    ...member,
                    profile: profilesData?.find(p => p.id === member.user_id) || { email: 'Unknown', full_name: 'Unknown User' }
                }));
                setMembers(combinedMembers);
            } else {
                setMembers([]);
            }

            // Fetch Invitations
            const { data: invitesData, error: invitesError } = await supabase
                .from('invitations')
                .select('*')
                .eq('organization_id', organizationId)
                .is('status', 'pending');

            if (invitesError) throw invitesError;
            setInvitations(invitesData || []);

        } catch (err: any) {
            console.error('Error fetching team:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddMember = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            if (!inviteEmail || !inviteFullName) return;

            // 1. Check if user already exists in profiles
            const { data: existingProfile } = await supabase
                .from('profiles')
                .select('id, email')
                .eq('email', inviteEmail)
                .single();

            if (existingProfile) {
                // 2. Add directly to organization_members
                const { error: memberError } = await supabase
                    .from('organization_members')
                    .insert({
                        organization_id: organizationId,
                        user_id: existingProfile.id,
                        role: inviteRole
                    });

                if (memberError) {
                    if (memberError.code === '23505') {
                        throw new Error('User is already a member of this organization.');
                    }
                    throw memberError;
                }

                setSuccess(`${inviteFullName} has been added to the team.`);
            } else {
                // 3. Create Invitation
                const { error } = await supabase
                    .from('invitations')
                    .insert({
                        organization_id: organizationId,
                        email: inviteEmail,
                        full_name: inviteFullName,
                        role: inviteRole,
                        created_by: user?.id
                    });

                if (error) throw error;
                setSuccess(`Invitation sent to ${inviteEmail}`);
            }

            setInviteEmail('');
            setInviteFullName('');
            setInviteRole('member');
            setIsInviteModalOpen(false);
            fetchTeamData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleCancelInvite = async (id: string) => {
        try {
            await supabase.from('invitations').delete().eq('id', id);
            fetchTeamData();
        } catch (err) {
            console.error(err);
        }
    }

    const handleRemoveMember = async (id: string) => {
        if (!confirm('Are you sure you want to remove this member?')) return;
        try {
            await supabase.from('organization_members').delete().eq('id', id);
            fetchTeamData();
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Team Management</h3>
                    <p className="text-sm text-slate-500">Manage access and roles within your organization.</p>
                </div>
                <button
                    onClick={() => setIsInviteModalOpen(true)}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-all shadow-lg flex items-center gap-2 active:scale-95"
                >
                    <Plus size={16} /> Add Team Member
                </button>
            </div>

            {error && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-sm font-medium animate-in slide-in-from-right-4">
                    {error}
                </div>
            )}

            {success && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-700 text-sm font-medium animate-in slide-in-from-right-4 flex items-center gap-2">
                    <CheckCircle size={18} />
                    {success}
                </div>
            )}

            {/* Members List */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80 flex items-center gap-2">
                    <Users size={18} className="text-slate-400" />
                    <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Active Members ({members.length})</h4>
                </div>
                <div className="divide-y divide-slate-100">
                    {members.map(member => (
                        <div key={member.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold overflow-hidden border border-slate-300/50 shadow-sm relative">
                                    {member.profile?.avatar_url ? (
                                        <img src={member.profile.avatar_url} alt={member.profile.full_name} className="w-full h-full object-cover" />
                                    ) : (
                                        member.profile?.full_name?.charAt(0).toUpperCase() || 'U'
                                    )}
                                    {member.role === 'owner' && (
                                        <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full border border-slate-200">
                                            <Shield size={10} className="text-amber-500 fill-amber-500" />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">{member.profile?.full_name || 'Unknown User'}</p>
                                    <p className="text-xs text-slate-500 font-medium">{member.profile?.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 sm:justify-end">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${member.role === 'owner' ? 'bg-amber-100 text-amber-700 border border-amber-200/50' : member.role === 'admin' ? 'bg-indigo-100 text-indigo-700 border border-indigo-200/50' : 'bg-slate-100 text-slate-600 border border-slate-200/50'
                                    }`}>
                                    {member.role}
                                </span>
                                {member.user_id !== user?.id && (
                                    <button
                                        onClick={() => handleRemoveMember(member.id)}
                                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500 focus:outline-none"
                                        aria-label={`Remove team member ${member.profile?.full_name || 'Unknown User'}`}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Invitations List */}
            {invitations.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80 flex items-center gap-2">
                        <Mail size={18} className="text-slate-400" />
                        <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Pending Invitations ({invitations.length})</h4>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {invitations.map(invite => (
                            <div key={invite.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl border border-amber-100/50">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{invite.full_name || invite.email}</p>
                                        <p className="text-xs text-slate-500 font-medium">{invite.email} • Sent {new Date(invite.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 sm:justify-end">
                                    <div className="flex flex-col items-end gap-1.5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded-md">Role: {invite.role}</span>
                                            <button
                                                onClick={() => {
                                                    navigator.clipboard.writeText(`${window.location.origin}/login?invite=${invite.token}`);
                                                    alert('Invite link copied to clipboard!');
                                                }}
                                                className="text-indigo-600 text-xs font-bold hover:text-indigo-800 flex items-center gap-1 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 focus:outline-none rounded-sm"
                                                aria-label="Copy invitation link"
                                            >
                                                <Copy size={12} /> Copy Link
                                            </button>
                                        </div>
                                        <span className="text-[10px] text-slate-400 font-medium">Expires {new Date(new Date(invite.created_at).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                                    </div>
                                    <button
                                        onClick={() => handleCancelInvite(invite.id)}
                                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500 focus:outline-none"
                                        aria-label={`Cancel invitation for ${invite.full_name || invite.email}`}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Add Member Modal */}
            {isInviteModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                <Users size={18} className="text-indigo-600" />
                                Add Team Member
                            </h3>
                            <button onClick={() => setIsInviteModalOpen(false)} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-slate-200 rounded-full transition-colors">
                                <X size={18} />
                            </button>
                        </div>
                        <form onSubmit={handleAddMember} className="p-6 space-y-5">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-medium"
                                    placeholder="Jane Doe"
                                    value={inviteFullName}
                                    onChange={e => setInviteFullName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-medium"
                                    placeholder="colleague@example.com"
                                    value={inviteEmail}
                                    onChange={e => setInviteEmail(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Role</label>
                                <select
                                    value={inviteRole}
                                    onChange={e => setInviteRole(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-medium cursor-pointer"
                                >
                                    <option value="member">Member</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 flex gap-3">
                                <Shield size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                                <p className="text-xs text-indigo-700 font-medium leading-relaxed">
                                    If the user already has an account, they will be added immediately. Otherwise, an invitation link will be created.
                                </p>
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setIsInviteModalOpen(false)} className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
                                <button type="submit" className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg active:scale-95">Add Member</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeamSettings;
