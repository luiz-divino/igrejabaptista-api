export interface HttpRequest<
  Tbody = any,
  Tparams = any,
  Tquery = any,
  Theaders = any,
> {
  body?: Tbody;
  params?: Tparams;
  query?: Tquery;
  headers?: Theaders;
  userId?: string;
}

export interface HttpResponse<Tbody = any> {
  statusCode: number;
  body?: Tbody;
}
