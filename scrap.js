import query from "./query.js"
import {
  problemListPayload,
  getSubmissionsPayload,
  getSubmissionCodePayload,
} from "./payload.js"
import { writeToPath } from "fast-csv"

const data = []

const {
  problemsetQuestionList: { questions },
} = await query(problemListPayload)

const questionSlugs = questions.map(({ titleSlug }) => titleSlug)

for (const questionSlug of questionSlugs) {
  const {
    questionSubmissionList: {
      submissions: [submission],
    },
  } = await query(getSubmissionsPayload(questionSlug))

  console.log(questionSlug, submission?.id)

  if (!submission) continue

  const { submissionDetails } = await query(
    getSubmissionCodePayload(submission.id)
  )

  if (!submissionDetails?.code) continue

  data.push({
    code: submissionDetails.code,
    questionSlug,
    questionURL: "https://leetcode.com/problems/" + questionSlug,
    isAiGenerated: false,
  })
}

writeToPath("output.csv", data, { headers: true }).on("finish", () =>
  console.log("CSV file saved successfully!")
)
