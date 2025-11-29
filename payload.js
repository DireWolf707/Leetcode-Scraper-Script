export const problemListPayload = {
  query: `
      query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
        problemsetQuestionList: questionList(
          categorySlug: $categorySlug
          limit: $limit
          skip: $skip
          filters: $filters
        ) {
          questions: data {
            status
            titleSlug
          }
        }
      }
    `,
  variables: {
    categorySlug: "all-code-essentials",
    skip: 0,
    limit: 800,
    filters: {
      status: "AC",
    },
  },
  operationName: "problemsetQuestionList",
}

export const getSubmissionsPayload = (questionSlug) => ({
  query: `
    query submissionList($offset: Int!, $limit: Int!, $lastKey: String, $questionSlug: String!, $lang: Int, $status: Int) {
      questionSubmissionList(
        offset: $offset
        limit: $limit
        lastKey: $lastKey
        questionSlug: $questionSlug
        lang: $lang
        status: $status
      ) {
        submissions {
          id
          statusDisplay
          lang
        }
      }
    }
  `,
  variables: {
    questionSlug,
    lang: 0,
    offset: 0,
    limit: 3,
    status: 10,
  },
  operationName: "submissionList",
})

export const getSubmissionCodePayload = (submissionId) => ({
  query: `
    query submissionDetails($submissionId: Int!) {
      submissionDetails(submissionId: $submissionId) {
        code
      }
    }
  `,
  variables: {
    submissionId,
  },
  operationName: "submissionDetails",
})
