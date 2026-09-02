"use client";
import {
	Award,
	Calendar,
	CheckCircle2,
	Mic,
	MoreVertical,
	Search,
	Sparkles,
	Trash2,
	X,
	XCircle,
	Briefcase,
	TrendingUp,
	Layers,
} from "lucide-react";

import { useState, useEffect } from "react";
import { DragDropProvider, DragOverlay, useDroppable } from "@dnd-kit/react";
import { PointerSensor, DragEndEvent } from "@dnd-kit/dom";
import { Board, Column, JobAplication } from "../../lib/models/models.types";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { updateJobApplication } from "@/app/lib/actions/job-applications-server-action";
import CreateJobApplicationDialog from "./create-job-application-dialog";
import JobApplicationCard from "./job-application-card";
import { Input } from "../ui/input";

interface ColConfig {
	gradient: string;
	icon: React.ReactNode;
}

const COLUMN_CONFIG: Array<ColConfig> = [
	{
		gradient: "bg-gradient-to-r from-blue-600 to-cyan-500",
		icon: <Calendar className="h-4 w-4" />,
	},
	{
		gradient: "bg-gradient-to-r from-purple-600 to-indigo-500",
		icon: <CheckCircle2 className="h-4 w-4" />,
	},
	{
		gradient: "bg-gradient-to-r from-emerald-600 to-teal-500",
		icon: <Mic className="h-4 w-4" />,
	},
	{
		gradient: "bg-gradient-to-r from-amber-500 to-orange-500",
		icon: <Award className="h-4 w-4" />,
	},
	{
		gradient: "bg-gradient-to-r from-rose-500 to-red-600",
		icon: <XCircle className="h-4 w-4" />,
	},
];

interface KanbanBoardProps {
	board: Board;
	userId: string;
}

const DroppableColumn = ({
	column,
	config,
	boardId,
	sortedColumns,
	searchQuery,
	selectedTag,
	onDeleteJob,
}: {
	column: Column;
	config: ColConfig;
	boardId: string;
	sortedColumns: Column[];
	searchQuery: string;
	selectedTag: string | null;
	onDeleteJob?: (jobId: string) => void;
}) => {
	const { ref, isDropTarget: isOver } = useDroppable({
		id: column._id,
		data: {
			type: "column",
			columnId: column._id,
		},
	});

	let sortedJobs = [...(column.jobApplications ?? [])].sort(
		(a, b) => a.order - b.order,
	);

	// Apply Search & Tag Filters
	if (searchQuery.trim()) {
		const q = searchQuery.toLowerCase().trim();
		sortedJobs = sortedJobs.filter(
			(job) =>
				job.company.toLowerCase().includes(q) ||
				job.position.toLowerCase().includes(q) ||
				(job.location && job.location.toLowerCase().includes(q)) ||
				(job.description && job.description.toLowerCase().includes(q)),
		);
	}

	if (selectedTag) {
		sortedJobs = sortedJobs.filter((job) => job.tags?.includes(selectedTag));
	}

	return (
		<div ref={ref} className="flex flex-col h-full min-w-72 max-w-72 shrink transition-all duration-200">
			<Card
				className={`p-0 flex flex-col h-full border border-gray-200/90 rounded-2xl overflow-hidden transition-all duration-200 ${
					isOver
						? "ring-2 ring-cyan-500 ring-offset-2 shadow-xl bg-cyan-50/20 scale-[1.01]"
						: "hover:border-gray-300 shadow-sm"
				}`}
			>
				<CardHeader
					className={`${config.gradient} text-white p-3.5 shadow-xs`}
				>
					<div className="flex items-center justify-between">
						<div className="flex gap-2.5 items-center">
							<div className="p-1.5 rounded-lg bg-white/15 backdrop-blur-xs">
								{config.icon}
							</div>
							<CardTitle className="text-white text-sm font-bold tracking-wide">
								{column.name}
							</CardTitle>
							<Badge className="bg-white/20 hover:bg-white/30 text-white border-0 text-xs px-2 py-0.5 rounded-full font-semibold">
								{sortedJobs.length}
							</Badge>
						</div>
						<DropdownMenu>
							<DropdownMenuTrigger
								render={
									<Button
										className="h-7 w-7 text-white/90 hover:text-white hover:bg-white/20 rounded-lg"
										size="icon"
										variant="ghost"
									>
										<MoreVertical className="h-4 w-4" />
									</Button>
								}
							></DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuItem className="text-destructive text-xs cursor-pointer gap-2">
									<Trash2 className="h-3.5 w-3.5" />
									<span>Delete Column</span>
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</CardHeader>

				<CardContent className="space-y-3 p-3 bg-gray-50/70 flex-1 flex flex-col rounded-b-2xl w-full min-h-[480px]">
					<div className="flex flex-col gap-2.5 flex-1">
						{sortedJobs.length > 0 ? (
							sortedJobs.map((job) => (
								<JobApplicationCard
									key={job._id}
									job={{ ...job, columnId: column._id || job.columnId }}
									columns={sortedColumns}
									onDelete={onDeleteJob}
								/>
							))
						) : (
							<div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-200/80 rounded-xl p-4 text-center my-auto">
								<div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-2">
									<Layers className="h-4 w-4" />
								</div>
								<p className="text-xs font-medium text-gray-500">No applications</p>
								<p className="text-[11px] text-gray-400 mt-0.5">
									{searchQuery || selectedTag ? "No matches found" : "Drag cards here"}
								</p>
							</div>
						)}
					</div>

					<div className="pt-2 border-t border-gray-200/60">
						<CreateJobApplicationDialog columnId={column._id} boardId={boardId} />
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

function KanbanBoard({ board }: KanbanBoardProps) {
	const [boardState, setBoardState] = useState(board);
	const [activeJobId, setActiveJobId] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedTag, setSelectedTag] = useState<string | null>(null);

	useEffect(() => {
		setBoardState(board);
	}, [board]);

	const handleDeleteJob = (jobId: string) => {
		setBoardState((prev) => ({
			...prev,
			columns: prev.columns?.map((col) => ({
				...col,
				jobApplications: (col.jobApplications ?? []).filter((j) => j._id !== jobId),
			})),
		}));
	};

	const sortedColumns = [...(boardState.columns ?? [])].sort(
		(a, b) => a.order - b.order,
	);

	const allJobs = sortedColumns.flatMap((col) => col.jobApplications ?? []);
	
	// Collect unique tags
	const allTags = Array.from(
		new Set(allJobs.flatMap((j) => j.tags ?? [])),
	).filter(Boolean);

	// Calculated stats
	const totalApplications = allJobs.length;
	const interviewJobs = sortedColumns
		.filter((c) => c.name.toLowerCase().includes("interview"))
		.flatMap((c) => c.jobApplications ?? []).length;
	const offerJobs = sortedColumns
		.filter((c) => c.name.toLowerCase().includes("offer"))
		.flatMap((c) => c.jobApplications ?? []).length;

	const activeJob = activeJobId
		? (allJobs.find((job) => job._id === activeJobId) ?? null)
		: null;

	const getSortedJobs = (jobs: JobAplication[] | undefined) =>
		[...(jobs ?? [])].sort((a, b) => a.order - b.order);

	function findJobInColumns(jobId: string) {
		for (const column of sortedColumns) {
			const jobs = getSortedJobs(column.jobApplications);
			const index = jobs.findIndex((job) => job._id === jobId);
			if (index !== -1) {
				return {
					draggedJob: jobs[index],
					sourceColumn: column,
					sourceIndex: index,
				};
			}
		}
		return { draggedJob: null, sourceColumn: null, sourceIndex: -1 };
	}

	function determineDropTarget(targetId: string) {
		const column = sortedColumns.find((col) => col._id === targetId);
		if (column) {
			return { type: "column" as const, column, job: null, index: -1 };
		}

		for (const col of sortedColumns) {
			const jobs = getSortedJobs(col.jobApplications);
			const idx = jobs.findIndex((j) => j._id === targetId);
			if (idx !== -1) {
				return { type: "job" as const, column: col, job: jobs[idx], index: idx };
			}
		}

		return null;
	}

	function calculateNewOrder(
		dropTarget: NonNullable<ReturnType<typeof determineDropTarget>>,
		sourceColumn: Column,
		sourceIndex: number,
	) {
		const targetColumnId = dropTarget.column._id;
		let newOrder = 0;

		if (dropTarget.type === "column") {
			const targetJobs = getSortedJobs(dropTarget.column.jobApplications);
			newOrder = targetJobs.length;
		} else if (dropTarget.type === "job") {
			newOrder = dropTarget.index;
		}

		return { targetColumnId, newOrder };
	}

	async function handleDragEnd(event: DragEndEvent) {
		setActiveJobId(null);

		const source = event.operation?.source;
		const target = event.operation?.target;

		if (!source || !target || !boardState._id) return;

		const draggedJobId = source.id as string;
		const dropTargetId = target.id as string;

		if (draggedJobId === dropTargetId) return;

		const { draggedJob, sourceColumn, sourceIndex } =
			findJobInColumns(draggedJobId);

		if (!draggedJob || !sourceColumn) return;

		const dropTarget = determineDropTarget(dropTargetId);
		if (!dropTarget) return;

		const { targetColumnId, newOrder } = calculateNewOrder(
			dropTarget,
			sourceColumn,
			sourceIndex,
		);

		if (!targetColumnId) return;

		if (sourceColumn._id === targetColumnId && sourceIndex === newOrder) {
			return;
		}

		const previousBoardState = boardState;

		setBoardState((prev) => ({
			...prev,
			columns: prev.columns?.map((col) => {
				let jobs = getSortedJobs(col.jobApplications).filter(
					(j) => j._id !== draggedJobId,
				);

				if (col._id === targetColumnId) {
					const updatedJob = {
						...draggedJob,
						columnId: targetColumnId,
						order: newOrder,
					};
					jobs.splice(newOrder, 0, updatedJob);
					jobs = jobs.map((job, idx) => ({ ...job, order: idx }));
				}

				return {
					...col,
					jobApplications: jobs,
				};
			}),
		}));

		try {
			const res = await updateJobApplication(draggedJobId, {
				columnId: targetColumnId,
				order: newOrder,
			});

			if (res?.error) {
				console.error("Failed to move job application:", res.error);
				setBoardState(previousBoardState);
			}
		} catch (error) {
			console.error("Failed to move job application:", error);
			setBoardState(previousBoardState);
		}
	}

	return (
		<div className="space-y-6">
			{/* Dashboard Top Stats & Insights Banner */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="flex items-center gap-4 bg-gradient-to-br from-cyan-500/10 via-white to-blue-50/40 border border-cyan-100 p-4 rounded-2xl shadow-xs">
					<div className="h-11 w-11 rounded-xl bg-cyan-600 flex items-center justify-center text-white shadow-md shadow-cyan-600/20">
						<Briefcase className="h-5 w-5" />
					</div>
					<div>
						<p className="text-xs font-semibold text-cyan-800 uppercase tracking-wider">Total Tracked</p>
						<h4 className="text-2xl font-extrabold text-gray-900 mt-0.5">{totalApplications} Applications</h4>
					</div>
				</div>

				<div className="flex items-center gap-4 bg-gradient-to-br from-emerald-500/10 via-white to-teal-50/40 border border-emerald-100 p-4 rounded-2xl shadow-xs">
					<div className="h-11 w-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
						<TrendingUp className="h-5 w-5" />
					</div>
					<div>
						<p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">Interviewing</p>
						<h4 className="text-2xl font-extrabold text-gray-900 mt-0.5">{interviewJobs} Active Stage</h4>
					</div>
				</div>

				<div className="flex items-center gap-4 bg-gradient-to-br from-amber-500/10 via-white to-yellow-50/40 border border-amber-100 p-4 rounded-2xl shadow-xs">
					<div className="h-11 w-11 rounded-xl bg-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
						<Sparkles className="h-5 w-5" />
					</div>
					<div>
						<p className="text-xs font-semibold text-amber-800 uppercase tracking-wider">Offers Received</p>
						<h4 className="text-2xl font-extrabold text-gray-900 mt-0.5">{offerJobs} Offers</h4>
					</div>
				</div>
			</div>

			{/* Search & Tags Filter Bar */}
			<div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 border border-gray-200/90 rounded-2xl shadow-xs">
				<div className="relative flex-1 max-w-md">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
					<Input
						type="text"
						placeholder="Search by role, company, location..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="pl-9 pr-8 h-9 text-xs rounded-xl bg-gray-50/80 border-gray-200 focus:bg-white"
					/>
					{searchQuery && (
						<button
							onClick={() => setSearchQuery("")}
							className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
						>
							<X className="h-3.5 w-3.5" />
						</button>
					)}
				</div>

				{/* Quick Tag Pills */}
				<div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
					<button
						onClick={() => setSelectedTag(null)}
						className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${
							selectedTag === null
								? "bg-cyan-600 text-white shadow-xs"
								: "bg-gray-100 text-gray-600 hover:bg-gray-200"
						}`}
					>
						All Tags
					</button>

					{allTags.map((tag) => (
						<button
							key={tag}
							onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
							className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${
								selectedTag === tag
									? "bg-cyan-600 text-white shadow-xs"
									: "bg-gray-100 text-gray-600 hover:bg-gray-200"
							}`}
						>
							{tag}
						</button>
					))}

					{(searchQuery || selectedTag) && (
						<Button
							variant="ghost"
							size="sm"
							onClick={() => {
								setSearchQuery("");
								setSelectedTag(null);
							}}
							className="h-7 text-xs text-gray-500 hover:text-gray-900"
						>
							Reset
						</Button>
					)}
				</div>
			</div>

			{/* Drag Drop Kanban Board */}
			<DragDropProvider
				sensors={[PointerSensor]}
				onDragStart={(event) => {
					setActiveJobId(String((event.operation?.source?.id as string) ?? null));
				}}
				onDragEnd={handleDragEnd}
			>
				<div>
					<div className="flex gap-5 overflow-x-auto pb-6 min-h-full items-start">
						{sortedColumns.map((col, key) => {
							const config = COLUMN_CONFIG[key] || {
								gradient: "bg-gradient-to-r from-gray-600 to-gray-700",
								icon: <Calendar className="h-4 w-4" />,
							};
							return (
								<div key={col._id || key}>
									<DroppableColumn
										column={col}
										config={config}
										boardId={boardState._id}
										sortedColumns={sortedColumns}
										searchQuery={searchQuery}
										selectedTag={selectedTag}
										onDeleteJob={handleDeleteJob}
									/>
								</div>
							);
						})}
					</div>
				</div>{" "}
				<DragOverlay>
					{activeJob ? (
						<div className="w-72 max-w-full rotate-2 scale-105 shadow-2xl transition-transform duration-150 ease-out pointer-events-none opacity-95">
							<JobApplicationCard
								job={activeJob}
								columns={sortedColumns}
								isOverlay
							/>
						</div>
					) : null}
				</DragOverlay>
			</DragDropProvider>
		</div>
	);
}

export default KanbanBoard;
